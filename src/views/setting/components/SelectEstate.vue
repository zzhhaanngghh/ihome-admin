<template>
  <el-dialog title="请选择地产" :visible.sync="dialogFormVisible" width="30%">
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
</template>

<script>
  import { fetchBuildingList } from '@/api/building'
  import { parseTime } from '@/utils/index'
  import _ from 'lodash'
  export default {
    name: 'SelectEstate',
    data() {
      return {
        list: [],
        listLoading: false,
        layout: 'total, sizes, prev, pager, next, jumper',
        total: 0,
        background: true,
        elementLoadingText: '正在加载...',
        dialogFormVisible: false,
        queryForm: {
          pageNum: 1,
          pageSize: 10,
          queryBean: {},
        },
      }
    },
    created() {},
    methods: {
      showEdit(row) {
        if (!row) {
          this.title = '添加'
        } else {
          this.title = '审核表单'
          this.setStatus = row
          this.form = _.cloneDeep(row)
        }
        this.dialogFormVisible = true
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
      close() {
        this.dialogFormVisible = false
        // console.log(this.form.realEstateReview)
        this.$emit('fetch-data')
      },
      async confirm(value) {
        let _form = this.form.realEstateReview
        _form.evaluate = this.textarea
        _form.userId = this.form.userInfo.userId
        _form.reviewStatus = value ? 3 : 2
        const time = new Date()
        _form.reviewTime = parseTime(time)
        const { data } = await reviewRealEstate(_form)
        console.log(data)
        if (data.status === 0) {
          this.dialogFormVisible = false
          this.setStatus.realEstateReview.reviewStatus = 2
          this.$emit('fetch-data')
        } else {
          this.setStatus.realEstateReview.reviewStatus = 3
          if (value) {
            this.$emit('fetch-data')
            this.dialogFormVisible = false
          } else {
            this.$baseMessage(data.message, 'error')
          }
        }
      },
    },
  }
</script>
