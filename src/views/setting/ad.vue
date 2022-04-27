<template>
  <div class="container">
    <el-card shadow="hover" class="card">
      <el-divider content-position="left">
        首页广告位配置（备注：小程序会显示最新的5个广告位） TODO：有待改动
      </el-divider>

      <el-form
        ref="dynamicValidateForm"
        :model="dynamicValidateForm"
        label-width="100px"
        class="demo-dynamic"
      >
        <el-col :span="20" :offset="4">
          <el-form-item
            v-for="(domain, index) in dynamicValidateForm.domains"
            :key="domain.key"
            :label="'广告位' + index"
            :prop="'domains.' + index + '.src'"
            :rules="{
              required: true,
              message: '外链不能为空！',
              trigger: 'blur',
            }"
          >
            <el-row :gutter="10">
              <el-col :span="18">
                <el-input
                  v-model="domain.src"
                  placeholder="请输入外链"
                  clearable
                  prefix-icon="el-icon-link"
                  :style="{ width: '100%' }"
                >
                  <div slot="append">
                    <el-upload
                      ref="imageUrl"
                      :file-list="imageUrlfileList"
                      action="imageUrl"
                      :before-upload="imageUrlBeforeUpload"
                      name="file"
                      :http-request="uploadImage"
                      :show-file-list="false"
                      :data="domain"
                    >
                      <el-button
                        size="small"
                        type="primary"
                        icon="el-icon-upload"
                      >
                        点击上传
                      </el-button>
                    </el-upload>
                  </div>
                </el-input>
              </el-col>
              <el-col :span="4">
                <el-button @click.prevent="removeDomain(domain)">
                  删除
                </el-button>
              </el-col>
            </el-row>
          </el-form-item>
        </el-col>
        <el-col :span="12" :offset="8">
          <el-form-item>
            <el-button
              type="primary"
              @click="submitForm('dynamicValidateForm')"
            >
              提交
            </el-button>

            <el-button @click="addAD">新增广告</el-button>
            <el-button @click="resetForm('dynamicValidateForm')">
              重置
            </el-button>
          </el-form-item>
        </el-col>
      </el-form>
    </el-card>
    <el-dialog
      title="请选择地产"
      :visible.sync="buildingDialogVisible"
      width="30%"
    >
      <vab-query-form>
        <el-form
          ref="form"
          :model="queryForm"
          :inline="true"
          @submit.native.prevent
        >
          <el-form-item>
            <el-input
              v-model.trim="queryBean.floorName"
              placeholder="楼盘名称"
              clearable
            />
          </el-form-item>
          <el-form-item>
            <el-button
              icon="el-icon-search"
              type="primary"
              native-type="submit"
              @click="handleQuery"
            >
              查询
            </el-button>
          </el-form-item>
        </el-form>
      </vab-query-form>
      <el-table
        ref="tableSort"
        v-loading="listLoading"
        :data="list"
        :element-loading-text="elementLoadingText"
        :height="height"
        @selection-change="setSelectRows"
        @sort-change="tableSortChange"
      >
        <el-table-column
          show-overflow-tooltip
          prop="floorName"
          label="楼盘名称"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          label="项目名称"
          prop="base.projectName"
        ></el-table-column>
        <el-table-column show-overflow-tooltip label="选择">
          <template #default="{ row }">
            <el-button
              type="primary"
              icon="el-icon-connection"
              @click="handleSelect(row)"
            ></el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        :background="background"
        :current-page="queryForm.pageNum"
        :layout="layout"
        :page-size="queryForm.pageSize"
        :total="total"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"
      ></el-pagination>
    </el-dialog>
  </div>
</template>
<script>
  import { addConstant, getByType } from '@/api/tag'
  import { fetchBuildingList } from '@/api/building'
  import { createHouseInfo } from '@/api/house'
  import { upload } from '@/api/upload'
  import { uuid } from '@/utils/index'

  import _ from 'lodash'
  export default {
    name: 'Ad',
    data() {
      return {
        dynamicValidateForm: {
          domains: [
            {
              src: '',
              pixId: '',
              key: Date.now(),
            },
          ],
        },
        imageUrlfileList: [],
      }
    },
    created() {},
    mounted() {},
    methods: {
      showBuildingDialog() {
        this.fetchData()
        this.buildingDialogVisible = true
      },
      async fetchData() {
        this.listLoading = true
        // const
        const { data } = await fetchBuildingList(this.queryForm)
        const { body, message } = data
        if (message == '成功') {
          const { data, totalSize } = body
          this.total = totalSize
          this.list = data
          this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
          console.log(data)
        }
        this.listLoading = false
      },
      imageUrlBeforeUpload(file) {
        let isRightSize = file.size / 1024 / 1024 < 2
        if (!isRightSize) {
          this.$message.error('文件大小超过 2MB')
        }
        return isRightSize
      },
      async uploadImage(param) {
        console.log(param)
        const formData = new FormData()
        formData.append('fileType', 1)
        formData.append('file', param.file)
        const { data } = await upload(formData)
        if (data.status === 0) {
          this.$baseMessage('上传成功', 'success')
        }
        let key = param.data.key
        let list = _.cloneDeep(this.dynamicValidateForm.domains)
        let item = list.find((l) => l.key == key)
        item.pixId = data.body.fileId
        list = list.filter((l) => l.key !== key)
        list.push(item)
        this.dynamicValidateForm.domains = list
      },
      submitForm(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            let list = _.cloneDeep(this.dynamicValidateForm.domains)
            for (let index = 0; index < list.length; index++) {
              let item = {}
              item.constantId = uuid(32)
              item.constantType = 3
              item.constantValue = JSON.stringify(list[index])
              await addConstant(item)
            }
          } else {
            console.log('error submit!!')
            return false
          }
        })
      },
      resetForm(formName) {
        this.$refs[formName].resetFields()
      },
      removeDomain(item) {
        var index = this.dynamicValidateForm.domains.indexOf(item)
        if (index !== -1) {
          this.dynamicValidateForm.domains.splice(index, 1)
        }
      },
      addAD() {
        this.dynamicValidateForm.domains.push({
          src: '',
          key: Date.now(),
          pixId: '',
        })
      },
    },
  }
</script>
<style lang="scss" scoped>
  .container {
    display: flex;
    flex-direction: column;
  }
  .row-bg {
    padding: 10px 0;
    background-color: #f9fafc;
  }
  .card {
    border-radius: 20px;
    transition: all 0.3s cubic-bezier(0, 0, 0.5, 1);
  }
</style>
