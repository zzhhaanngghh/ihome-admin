<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogFormVisible"
    width="600px"
    @close="close"
  >
    <vab-upload
      ref="vabUpload"
      url="/upload"
      name="file"
      :limit="6"
      :size="2"
    ></vab-upload>
    <el-card shadow="hover">
      <el-form
        ref="extraForm"
        :model="extraForm"
        :rules="rules"
        label-width="80px"
      >
        <el-form-item label="地产名称" prop="floorName">
          <el-input
            v-model.trim="extraForm.floorName"
            autocomplete="off"
          ></el-input>
        </el-form-item>
        <el-form-item label="样图" prop="imgs">
          <el-button type="primary" @click="handleShow({ key: 'value' })">
            点击上传
          </el-button>
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="最低价格">
              <el-input
                v-model.trim="extraForm.priceMin"
                autocomplete="off"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最高价格">
              <el-input
                v-model.trim="extraForm.priceMax"
                autocomplete="off"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="地产标签">
          <el-select
            v-model="buildingTagsValue"
            multiple
            collapse-tags
            placeholder="请选择"
            size="medium"
          >
            <el-option
              v-for="item in buildingTags"
              :key="item.constantId"
              :label="item.constantValue"
              :value="item.constantId"
            ></el-option>
          </el-select>
          <!-- <el-input v-model.trim="extraForm.tags" autocomplete="off"></el-input> -->
        </el-form-item>
        <!-- 添加户型 -->
        <el-button @click="addHouse">新增户型</el-button>
        <el-form-item
          v-for="(house, index) in Houses"
          :key="house.key"
          :label="'户型' + index"
          :prop="'domains.' + index + '.value'"
        >
          <el-input v-model="house.value" disabled></el-input>
          <el-button @click.prevent="removeHouseType(house)">删除</el-button>
        </el-form-item>
        <!-- <el-input v-model.trim="extraForm.tags" autocomplete="off"></el-input> -->
      </el-form>
    </el-card>
    <div slot="footer" class="dialog-footer">
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" @click="save">添 加</el-button>
    </div>
    <el-dialog
      append-to-body
      title="新增户型"
      :visible.sync="dialogHouseTypeVisible"
      width="600px"
      @close="closeHouseType"
    >
      <el-form
        ref="houseTypeForm"
        :model="houseTypeForm"
        :rules="rules"
        label-width="100px"
      >
        <!-- businessRealEstateId (string, optional): 地产id ,
constructionArea (number, optional): 建筑面试 ,
estatesTags (string, optional): 标签 通过常量表获取 type传 2 ,
houseTypeId (string, optional): 户型id ,
imgId (string, optional): 图片id ,
price (integer, optional): 每平米价格 -->
        <el-row>
          <el-col :span="12">
            <el-form-item label="户型名称">
              <el-select
                v-model="houseTypeForm.houseTypeId"
                collapse-tags
                placeholder="请选择"
                size="medium"
              >
                <el-option
                  v-for="item in houseTypeIds"
                  :key="item.typeId"
                  :label="item.typeName"
                  :value="item.typeId"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="建筑面试">
              <el-input
                v-model.trim="houseTypeForm.constructionArea"
                autocomplete="off"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="标签">
              <el-select
                v-model="houseTypeForm.estatesTags"
                multiple
                collapse-tags
                placeholder="请选择"
                size="medium"
              >
                <el-option
                  v-for="item in houseTags"
                  :key="item.constantId"
                  :label="item.constantValue"
                  :value="item.constantId"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="每平米价格">
              <el-input
                v-model.trim="houseTypeForm.price"
                autocomplete="off"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="图片" prop="imageUrl">
          <el-upload
            ref="imageUrl"
            :file-list="imageUrlfileList"
            action="imageUrl"
            :before-upload="imageUrlBeforeUpload"
            name="file"
            :http-request="uploadImage"
          >
            <el-button size="small" type="primary" icon="el-icon-upload">
              点击上传
            </el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="closeHouseType">取 消</el-button>
        <el-button type="primary" @click="addHousesType">添 加</el-button>
      </div>
    </el-dialog>
  </el-dialog>
</template>

<script>
  import { Register, updateUserInfo } from '@/api/user'
  import { getByType, getHouseType } from '@/api/tag'
  import { addHouseType, getAllHouseType } from '@/api/house'
  import { uuid } from '@/utils/index'
  import VabUpload from './VabUpload.vue'
  import { upload, download } from '@/api/upload'
  import _ from 'lodash'
  export default {
    name: 'ExtraInfo',
    components: { VabUpload },
    data() {
      return {
        buildingTags: [],
        houseTags: [],
        houseTypeIds: [],
        buildingTagsValue: [],
        imageUrlfileList: [],
        extraForm: {
          userName: '',
          phone: '',
          roleId: '4',
          floorName: '',
          password: '',
        },
        buildingVo: [],
        Houses: [],
        rules: {
          userName: [
            { required: true, trigger: 'blur', message: '请输入用户昵称' },
          ],
        },
        houseTypeForm: {
          businessRealEstateId: '',
          constructionArea: 0,
          estatesTags: '',
          houseTypeId: '',
          imgId: '',
          price: 0,
        },
        title: '',
        dialogFormVisible: false,
        dialogHouseTypeVisible: false,
        show: false,
      }
    },
    created() {
      this.fetchBuildingTagData()
      this.fetchHouseTagData()
      this.fetchHouseIdData()
    },

    methods: {
      //添加户型
      addHousesType() {
        let item = _.cloneDeep(this.houseTypeForm)
        item.price = Number(this.houseTypeForm.price)
        item.constructionArea = Number(this.houseTypeForm.constructionArea)
        item.businessRealEstateId = this.buildingVo.floorId
        item.houseTypeId = uuid(32)
        //处理estatesTags
        item.estatesTags = ''
        for (
          let index = 0;
          index < this.houseTypeForm.estatesTags.length;
          index++
        ) {
          item.estatesTags =
            this.houseTypeForm.estatesTags[index] + ',' + item.estatesTags
        }
        item.estatesTags = item.estatesTags.substring(
          0,
          item.estatesTags.length - 1
        )
        console.log(
          '%c [ this.houseTypeForm ]-245',
          'font-size:13px; background:pink; color:#bf2c9f;',
          item
        )
        this.$refs['houseTypeForm'].validate(async (valid) => {
          if (valid) {
            const { msg } = await addHouseType(item)
            this.$baseMessage(msg, 'success')
            this.$emit('fetch-data')
            this.close()
          } else {
            return false
          }
        })
      },
      handleShow(data) {
        this.$refs['vabUpload'].handleShow(data)
      },
      imageUrlBeforeUpload(file) {
        let isRightSize = file.size / 1024 / 1024 < 2
        if (!isRightSize) {
          this.$message.error('文件大小超过 2MB')
        }
        return isRightSize
      },
      async uploadImage(param) {
        const formData = new FormData()
        formData.append('fileType', 1)
        formData.append('file', param.file)
        console.log(formData)
        const { data } = await upload(formData)
        this.houseTypeForm.imgId = data.body.fileId
      },
      showEdit(row) {
        if (row) {
          this.title = '配置额外信息'
          this.show = true
          console.log(row)
          this.buildingVo = Object.assign({}, row)
        }
        this.dialogFormVisible = true
      },
      close() {
        this.$refs['extraForm'].resetFields()
        this.extraForm = this.$options.data().extraForm
        this.dialogFormVisible = false
      },
      closeHouseType() {
        this.dialogHouseTypeVisible = false
      },
      save() {
        this.$refs['extraForm'].validate(async (valid) => {
          if (valid) {
            if (this.title == '添加驻场人员') {
              const { msg } = await Register(this.extraForm)
              this.$baseMessage(msg, 'success')
              this.$emit('fetch-data')
              this.close()
            } else {
              const { msg } = await updateUserInfo(this.extraForm)
              this.$baseMessage(msg, 'success')
              this.$emit('fetch-data')
              this.close()
            }
          } else {
            return false
          }
        })
      },
      async fetchBuildingTagData() {
        let pushData = {}
        pushData.type = 4
        const { data } = await getByType(pushData)
        this.buildingTags = data.body
        this.$baseNotify('地产标签获取完毕！', '成功', 'success', 'top-right')
      },
      async fetchHouseTagData() {
        let pushData = {}
        pushData.type = 2
        const { data } = await getByType(pushData)
        this.houseTags = data.body
        this.$baseNotify('房源标签获取完毕！', '成功', 'success', 'top-right')
      },
      async fetchHouseIdData() {
        const { data } = await getHouseType()
        this.houseTypeIds = data.body
        this.$baseNotify('房源ID获取完毕！', '成功', 'success', 'top-right')
      },
      removeHouseType(item) {
        var index = this.Houses.indexOf(item)
        if (index !== -1) {
          this.Houses.splice(index, 1)
        }
      },
      addHouse() {
        this.dialogHouseTypeVisible = true
        // this.Houses.push({
        //   value: 'scss',
        //   key: Date.now(),
        // })
      },
    },
  }
</script>
<style lang="scss" scoped>
  .vab-upload {
    z-index: 9999 !important;
  }
</style>
