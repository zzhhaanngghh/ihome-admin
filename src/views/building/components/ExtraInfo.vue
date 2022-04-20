<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogFormVisible"
    width="600px"
    @close="close"
  >
    <el-card shadow="hover">
      <el-form
        ref="extraForm"
        :model="extraForm"
        :rules="rules"
        label-width="100px"
      >
        <el-form-item label="地产ID" prop="estateId">
          <el-input
            v-model.trim="extraForm.estateId"
            autocomplete="off"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="样图" prop="imgs">
          <el-upload
            ref="imageUrl"
            :file-list="imageUrlfileList"
            action="imageUrl"
            :before-upload="imageUrlBeforeUpload"
            name="file"
            :http-request="uploadImage"
            multiple
          >
            <el-button size="small" type="primary" icon="el-icon-upload">
              点击上传
            </el-button>
          </el-upload>
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="最低价格(万元)" prop="priceMin">
              <el-input-number
                v-model.trim="extraForm.priceMin"
                autocomplete="off"
                :min="0"
              ></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最高价格(万元)" prop="priceMax">
              <el-input-number
                v-model.trim="extraForm.priceMax"
                autocomplete="off"
                :min="0"
              ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="地产标签" prop="tags">
          <el-select
            v-model="extraForm.tags"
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
        </el-form-item>
        <!-- 添加户型 -->
        <el-button type="primary" @click="addHouse">新增户型</el-button>
        <el-form-item
          v-for="(house, index) in Houses"
          :key="house.key"
          label="户型名称"
          :prop="'house.' + index + '.value'"
        >
          <el-row :gutter="10">
            <el-col :span="18">
              <el-input v-model="house.value" disabled></el-input>
            </el-col>
            <!-- <el-col :span="4">
              <el-button @click.prevent="removeHouseType(house)">
                删除
              </el-button>
            </el-col> -->
          </el-row>
        </el-form-item>
      </el-form>
    </el-card>
    <div slot="footer" class="dialog-footer">
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" @click="save">确 定</el-button>
    </div>
    <el-dialog
      append-to-body
      title="新增户型"
      :visible.sync="dialogHouseTypeVisible"
      width="700px"
      @close="closeHouseType"
    >
      <el-form
        ref="houseTypeForm"
        :model="houseTypeForm"
        :rules="houseRules"
        label-width="120px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="户型名称" prop="houseTypeId">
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
            <el-form-item label="建筑面积(平方米)" prop="constructionArea">
              <el-input-number
                v-model.trim="houseTypeForm.constructionArea"
                autocomplete="off"
                :min="0"
              ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="标签" prop="estatesTags">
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
            <el-form-item label="每平米价格(万元)" prop="price">
              <el-input-number
                v-model.trim="houseTypeForm.price"
                autocomplete="off"
                :min="0"
              ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="图片" prop="imageUrlfileList">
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
  import { setExtraInfo } from '@/api/building'
  import { getByType, getHouseType } from '@/api/tag'
  import { addHouseType, getAllHouseType } from '@/api/house'
  import { upload } from '@/api/upload'
  import _ from 'lodash'
  export default {
    name: 'ExtraInfo',
    data() {
      return {
        buildingTags: [],
        houseTags: [],
        houseTypeIds: [],
        buildingTagsValue: [],
        imageUrlfileList: [],
        extraForm: {
          estateId: '',
          imgs: [],
          priceMax: 0,
          priceMin: 0,
          tags: [],
        },
        buildingVo: [],
        Houses: [],
        rules: {
          userName: [
            { required: true, trigger: 'blur', message: '请输入用户昵称' },
          ],
          priceMin: [
            { required: true, trigger: 'blur', message: '请输入最低价格' },
          ],
          priceMax: [
            { required: true, trigger: 'blur', message: '请输入最高价格' },
          ],
          tags: [
            { required: true, trigger: 'blur', message: '请选择地产标签' },
          ],
        },
        houseRules: {
          estatesTags: [
            { required: true, trigger: 'blur', message: '请选择户型标签' },
          ],
          houseTypeId: [
            { required: true, trigger: 'blur', message: '请选择户型名称' },
          ],
          priceMax: [
            { required: true, trigger: 'blur', message: '请输入最高价格' },
          ],
          imageUrlfileList: [
            { required: true, trigger: 'blur', message: '请上传户型图片' },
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
    methods: {
      //添加户型
      addHousesType() {
        let item = _.cloneDeep(this.houseTypeForm)
        item.price = Number(this.houseTypeForm.price)
        item.constructionArea = Number(this.houseTypeForm.constructionArea)
        item.businessRealEstateId = this.buildingVo.floorId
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
        if (item.constructionArea == 0) {
          this.$baseMessage('建筑面积不能为0', 'error')
          return
        } else if (item.price == 0) {
          this.$baseMessage('价格不能为0', 'error')
          return
        }
        this.$refs['houseTypeForm'].validate(async (valid) => {
          if (valid) {
            const { data } = await addHouseType(item)
            this.$baseMessage(data.message, 'success')
            this.$emit('fetch-data')
            this.Houses.push({
              value: this.houseTypeIds[this.houseTypeForm.houseTypeId].typeName,
              key: Date.now(),
            })
            this.closeHouseType()
          } else {
            return false
          }
        })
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
        this.dialogHouseTypeVisible
          ? (this.houseTypeForm.imgId = data.body.fileId)
          : this.extraForm.imgs.push(data.body.fileId)
      },
      //获取绑定后过的户型
      async getBindHouseType() {
        const { data } = await getAllHouseType({
          businessEstateId: this.extraForm.estateId,
        })
        if (data.status === 0) {
          if (data.body.length != 0) {
            let _array = data.body
            for (let index = 0; index < _array.length; index++) {
              let item = {}
              item.value = _array[index].houseTypeNme
              this.Houses.push(item)
            }
          }
        }
      },
      showEdit(row) {
        if (row) {
          this.title = '配置额外信息'
          this.show = true
          this.buildingVo = Object.assign({}, row)
          this.extraForm.estateId = row.floorId
          this.fetchBuildingTagData()
          this.fetchHouseTagData()
          this.fetchHouseIdData()
          this.getBindHouseType()
        }
        this.dialogFormVisible = true
      },
      close() {
        this.$refs['extraForm'].resetFields()
        this.dialogFormVisible = false
        this.extraForm = {
          estateId: '',
          imgs: [],
          priceMax: 0,
          priceMin: 0,
          tags: [],
        }
      },
      closeHouseType() {
        this.$refs['houseTypeForm'].resetFields()
        this.dialogHouseTypeVisible = false
        this.houseTypeForm = {
          businessRealEstateId: '',
          constructionArea: 0,
          estatesTags: '',
          houseTypeId: '',
          imgId: '',
          price: 0,
        }
      },
      // 保存额外信息
      save() {
        if (this.extraForm.tags.length == 0) {
          this.$baseMessage('请上传样图', 'error')
          return 0
        } else if (this.extraForm.priceMax == 0) {
          this.$baseMessage('最高价不能为0', 'error')
        } else if (this.extraForm.priceMin == 0) {
          this.$baseMessage('最低价不能为0', 'error')
        }
        this.$refs['extraForm'].validate(async (valid) => {
          if (valid) {
            let item = _.cloneDeep(this.extraForm)
            for (let index = 0; index < this.extraForm.tags.length; index++) {
              item.tags = this.extraForm.tags[index] + ',' + item.tags
            }
            item.tags = item.tags.substring(0, item.tags.length - 1)
            for (let index = 0; index < this.extraForm.imgs.length; index++) {
              item.imgs = this.extraForm.imgs[index] + ',' + item.imgs
            }
            item.imgs = item.imgs.substring(0, item.imgs.length - 1)
            item.priceMax = Number(item.priceMax)
            item.priceMin = Number(item.priceMin)
            const { data } = await setExtraInfo(item)
            this.$baseMessage(data.message, 'success')
            this.$emit('fetch-data')
            this.close()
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
        console.log(houseTypeIds)
        this.$baseNotify('房源ID获取完毕！', '成功', 'success', 'top-right')
      },
      removeHouseType(item) {
        //todo;删除户型
        var index = this.Houses.indexOf(item)
        if (index !== -1) {
          this.Houses.splice(index, 1)
        }
      },
      addHouse() {
        this.dialogHouseTypeVisible = true
      },
    },
  }
</script>
<style lang="scss" scoped>
  .vab-upload {
    z-index: 9999 !important;
  }
</style>
